import React, { Component } from "react";

interface CompanyState {
  company: string;
}

class Company extends Component<{}, CompanyState> {
  constructor(props: {}) {
    super(props);
    // Khởi tạo state ban đầu
    this.state = {
      company: "Rikkei Academy",
    };
  }

  // Hàm xử lý khi click
  handleChangeState = () => {
    this.setState({
      company: "RikkeiSoft",
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Company: {this.state.company}</h1>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    );
  }
}

export default Company;
