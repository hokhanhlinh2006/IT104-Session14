import React, { Component } from "react";

interface Exersice01State {
  userName: string;
}

class Exersice01 extends Component<{}, Exersice01State> {
  constructor(props: {}) {
    super(props);
    // Khởi tạo state
    this.state = {
      userName: "Hồ Khánh Linh",
    };
  }

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Xin chào, {this.state.userName} 👋</h1>
      </div>
    );
  }
}

export default Exersice01;
