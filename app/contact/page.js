"use client";

import { Typography, Breadcrumb } from "antd";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function ContactPage() {
  return (
    <div>
      <Breadcrumb style={{ marginBottom: "16px" }}>
        <Breadcrumb.Item>
          <Link href="/">Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>Contact</Breadcrumb.Item>
      </Breadcrumb>

      <Title level={2}>Contact Page</Title>
      <Paragraph>
        Ini halaman Contact. Navigasi berfungsi dengan Link + Breadcrumb.
      </Paragraph>
    </div>
  );
}
