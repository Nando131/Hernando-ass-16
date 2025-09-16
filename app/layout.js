"use client";

import { Layout, Menu } from "antd";
import Link from "next/link";
import "./globals.css";

const { Header, Content, Footer } = Layout;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          <Header>
            <Menu theme="dark" mode="horizontal" selectable={false}>
              <Menu.Item key="home">
                <Link href="/">Home</Link>
              </Menu.Item>
              <Menu.Item key="about">
                <Link href="/about">About</Link>
              </Menu.Item>
              <Menu.Item key="contact">
                <Link href="/contact">Contact</Link>
              </Menu.Item>
            </Menu>
          </Header>

          <Content style={{ padding: "20px 50px" }}>
            {children}
          </Content>

          <Footer style={{ textAlign: "center" }}>
            © {new Date().getFullYear()} Next.js + Ant Design
          </Footer>
        </Layout>
      </body>
    </html>
  );
}
