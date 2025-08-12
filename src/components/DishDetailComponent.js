import React, { Component } from "react";
import {
  Card,
  CardImg,
  CardText,
  CardBody,
  CardTitle,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import { Link } from "react-router-dom";
import { LocalForm, Control, Errors } from "react-redux-form";

const required = (val) => val && val.length;
const minLength = (len) => (val) => val && val.length >= len;
const maxLength = (len) => (val) => !val || val.length <= len;

class CommentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isModalOpen: false,
    };
    this.toggleModal = this.toggleModal.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  toggleModal() {
    this.setState((prevState) => ({
      isModalOpen: !prevState.isModalOpen,
    }));
  }

  handleSubmit(values) {
    console.log("Submitted Comment:", {
      dishId: this.props.dishId,
      rating: values.rating,
      author: values.author,
      comment: values.comment,
    });
    this.toggleModal();
  }

  render() {
    return (
      <div>
        <Button outline onClick={this.toggleModal}>
          <span className="fa fa-pencil fa-lg"></span> Submit Comment
        </Button>
        <Modal isOpen={this.state.isModalOpen} toggle={this.toggleModal}>
          <ModalHeader toggle={this.toggleModal}>Submit Comment</ModalHeader>
          <ModalBody>
            <LocalForm onSubmit={(values) => this.handleSubmit(values)}>
              <div className="form-group">
                <label htmlFor="rating">Rating</label>
                <Control.select
                  model=".rating"
                  id="rating"
                  name="rating"
                  className="form-control"
                  defaultValue="1"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </Control.select>
              </div>

              <div className="form-group">
                <label htmlFor="author">Your Name</label>
                <Control.text
                  model=".author"
                  id="author"
                  name="author"
                  placeholder="Your Name"
                  className="form-control"
                  validators={{
                    required,
                    minLength: minLength(3),
                    maxLength: maxLength(15),
                  }}
                />
                <Errors
                  className="text-danger"
                  model=".author"
                  show="touched"
                  messages={{
                    required: "Required",
                    minLength: "Must be greater than 2 characters",
                    maxLength: "Must be 15 characters or less",
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="comment">Comment</label>
                <Control.textarea
                  model=".comment"
                  id="comment"
                  name="comment"
                  rows="6"
                  className="form-control"
                />
              </div>

              <Button
                type="submit"
                color="primary"
                style={{ marginTop: "10px" }}
              >
                Submit
              </Button>
            </LocalForm>
          </ModalBody>
        </Modal>
      </div>
    );
  }
}

class DishDetail extends Component {
  renderDish(dish) {
    if (dish != null) {
      return (
        <Card>
          <CardImg top src={dish.image} alt={dish.name} />
          <CardBody>
            <CardTitle style={{ fontWeight: "bold", color: "#000000" }}>
              {dish.name}
            </CardTitle>
            <CardText style={{ color: "#000000" }}>{dish.description}</CardText>
          </CardBody>
        </Card>
      );
    } else {
      return <div></div>;
    }
  }

  renderComments(comments) {
    if (comments != null) {
      const commentList = comments.map((comment) => (
        <li key={comment.id}>
          <p>{comment.comment}</p>
          <p>
            -- {comment.author},{" "}
            {new Intl.DateTimeFormat("en-US", {
              year: "numeric",
              month: "short",
              day: "2-digit",
            }).format(new Date(Date.parse(comment.date)))}
          </p>
        </li>
      ));

      return (
        <div>
          <h4 style={{ fontWeight: "bold", color: "#000000" }}>Comments</h4>
          <ul
            className="list-unstyled"
            style={{ color: "#000000ff", fontWeight: "500" }}
          >
            {commentList}
          </ul>
          <CommentForm dishId={this.props.dish.id} />
        </div>
      );
    } else {
      return <div></div>;
    }
  }

  render() {
    const { dish, comments } = this.props;
    if (dish != null) {
      return (
        <React.Fragment>
          {/* Purple header bar */}
          <div
            style={{
              background: "#9477cb",
              color: "white",
              padding: "60px 0",
              textAlign: "left",
            }}
          >
            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "0 15px",
              }}
            >
              <h1
                style={{
                  fontSize: "46px",
                  margin: "0 0 20px 0",
                }}
              >
                Ristorante con Fusion
              </h1>
              <p
                style={{
                  fontSize: "19px",
                  fontWeight: "600",
                  margin: 0,
                  opacity: 0.9,
                  maxWidth: "600px",
                  lineHeight: "1.6",
                }}
              >
                We take inspiration from the World's best cuisines, and create a
                unique fusion experience. Our lipsmacking creations will tickle
                your culinary senses!
              </p>
            </div>
          </div>

          <div className="container">
            <div className="row align-items-center">
              <div className="col-auto" style={{ marginBottom: "10px" }}>
                <div
                  style={{
                    backgroundColor: "#e8ecef",
                    padding: "8px 12px",
                    borderRadius: "5px",
                    display: "inline-block",
                  }}
                >
                  <Breadcrumb
                    listClassName="m-0"
                    className="mb-0 p-0"
                    style={{ backgroundColor: "transparent" }}
                  >
                    <BreadcrumbItem style={{ textDecoration: "none" }}>
                      <Link style={{ textDecoration: "none" }} to="/menu">
                        Home / Menu
                      </Link>
                    </BreadcrumbItem>
                    <BreadcrumbItem
                      active
                      style={{ color: "#6c757d", fontWeight: "500" }}
                    >
                      {dish.name}
                    </BreadcrumbItem>
                  </Breadcrumb>
                </div>
              </div>
              <div className="col-12">
                <h3 style={{ fontWeight: "bold", color: "#000000" }}>Menu</h3>
                <hr />
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-5 m-1">{this.renderDish(dish)}</div>
              <div className="col-12 col-md-5 m-1">
                {this.renderComments(comments)}
              </div>
            </div>
          </div>
        </React.Fragment>
      );
    } else {
      return <div></div>;
    }
  }
}

export default DishDetail;
