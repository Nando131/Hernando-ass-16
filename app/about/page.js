"use client";

import { Typography, Breadcrumb } from "antd";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function AboutPage() {
  return (
    <div>
      <Breadcrumb style={{ marginBottom: "16px" }}>
        <Breadcrumb.Item>
          <Link href="/">Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>About</Breadcrumb.Item>
      </Breadcrumb>

      <Title level={2}>About Page</Title>
      <Paragraph>
        Ini halaman About. Kamu bisa balik ke Home lewat breadcrumb atau menu.
      </Paragraph>
    </div>
  );
}
