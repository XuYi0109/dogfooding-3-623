import { useAuth } from '../hooks/useAuth';
import './Header.css';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <h1>员工管理系统</h1>
      <div className="header-user">
        <span>欢迎，{user?.username}</span>
        <button className="btn-logout" onClick={logout}>
          退出登录
        </button>
      </div>
    </header>
  );
}
