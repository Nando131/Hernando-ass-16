"use client";

import { Typography, Breadcrumb } from "antd";

const { Title, Paragraph } = Typography;

export default function HomePage() {
  return (
    <div>
      <Breadcrumb style={{ marginBottom: "16px" }}>
        <Breadcrumb.Item>Home</Breadcrumb.Item>
      </Breadcrumb>

      <Title level={2}>Welcome to Home Page</Title>
      <Paragraph>
        Ini adalah halaman utama. Gunakan menu di atas untuk navigasi.
      </Paragraph>
    </div>
  );
}
