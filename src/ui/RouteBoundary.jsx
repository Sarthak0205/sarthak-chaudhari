import { Component } from "react";

export default class RouteBoundary extends Component {
  state = { failed: false };

  componentDidUpdate(previous) {
    if (this.state.failed && previous.path !== this.props.path) this.setState({ failed: false });
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="route-message" role="alert">
        <h1>Unable to load this page</h1>
        <p>Check your connection and <a href={window.location.href}>reload the page</a> or <a href="/">return home</a>.</p>
      </section>
    );
  }
}
