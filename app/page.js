'use client'
import React from "react";
import { Table, Button, message } from "antd";

function TableQuiz() {
  const columns = [
    {
      title: "Student Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
      sorter: (a, b) => a.score - b.score,
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) => (
        <Button
          type="primary"
          onClick={() =>
            message.info(`${record.name} scored ${record.score}`)
          }
        >
          View
        </Button>
      ),
    },
  ];

  const dataSource = [
    { key: 1, name: "Abhirat", class: "11RPL", score: 85 },
    { key: 2, name: "Cherryl", class: "11RPL", score: 92 },
    { key: 3, name: "Christvin", class: "11RPL", score: 78 },
    { key: 4, name: "Felix", class: "11RPL", score: 88 },
    { key: 5, name: "Slyvia", class: "11RPL", score: 95 },
    { key: 6, name: "Irene", class: "11RPL", score: 67 },
    { key: 7, name: "Tjong", class: "11RPL", score: 80 },
    { key: 8, name: "Hernando", class: "11RPL", score: 90 },
    { key: 9, name: "Wirya", class: "11RPL", score: 72 },
    { key: 10, name: "Sunaryo", class: "11RPL", score: 85 },
    { key: 11, name: "Philip", class: "11RPL", score: 77 },
    { key: 12, name: "Rico", class: "11RPL", score: 89 },
    { key: 13, name: "Ken", class: "11RPL", score: 94 },
    { key: 14, name: "Stevanus", class: "11RPL", score: 81 },
    { key: 15, name: "Lionel", class: "11RPL", score: 70 },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Student Scores</h1>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}

export default TableQuiz;
