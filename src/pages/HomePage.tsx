import { Link } from "react-router-dom";
import { useTheme } from "../theme";

export function HomePage() {
  const { theme } = useTheme();
  return (
    <>
      <div className="title-row">
        <div>
          <h1>待办清单</h1>
          <p className="sub">V4.0 RC · 首页 · 当前 {theme}</p>
        </div>
      </div>
      <p>这是多页工程的入口。待办数据仍由待办页读写 localStorage，首页不改业务组件。</p>
      <p>
        <Link to="/todos">打开待办页</Link>
      </p>
    </>
  );
}
