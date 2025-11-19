import { List, Card, Typography } from "antd";

const { Title, Text } = Typography;

export default function StudentsISR({ students, lastUpdatedAt }) {
  return (
    <div style={{ padding: "20px" }}>
      <Title level={2}>Students (ISR)</Title>

      <Text type="secondary">
        Last Updated At: {lastUpdatedAt}
      </Text>
      <br />
      <Text type="secondary">
        This page automatically regenerates every 30 seconds.
      </Text>

      <List
        style={{ marginTop: "20px" }}
        grid={{ gutter: 16, column: 3 }}
        dataSource={students}
        renderItem={(item) => (
          <List.Item>
            <Card title={item.firstName + " " + item.lastName}>
              <p><strong>ID:</strong> {item.id}</p>
              <p><strong>Username:</strong> {item.username}</p>
              <p><strong>Email:</strong> {item.email}</p>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();

  const students = data.users || [];   

  const lastUpdatedAt = new Date().toLocaleString("en-US", {
    hour12: false,
  });

  return {
    props: {
      students,
      lastUpdatedAt,
    },
    revalidate: 30,
  };
}
