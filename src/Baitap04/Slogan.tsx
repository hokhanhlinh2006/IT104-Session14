import React, { Component } from "react";

interface SloganState {
  text: string;
}

class Slogan extends Component<{}, SloganState> {
  constructor(props: {}) {
    super(props);
    // Khởi tạo state
    this.state = {
      text: "Học code để đi làm",
    };
  }

  // Hàm thay đổi state khi click
  handleChangeState = () => {
    this.setState({
      text: "Học code sẽ thành công. Cố lên!!!",
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Slogan: "{this.state.text}"</h1>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    );
  }
}

export default Slogan;
