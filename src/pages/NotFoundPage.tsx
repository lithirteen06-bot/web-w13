import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <>
      <h1>页面不存在</h1>
      <p className="sub">这个地址没有对应的页面。</p>
      <p>
        <Link to="/">返回首页</Link>
      </p>
    </>
  );
}
