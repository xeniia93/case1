import './Header.css';
export function Header() {
    return (
        <header className="header">
            <div className="logo">Меня зовут Ефремова Ксения</div>
            <nav className="nav">
                <li>На главную</li>
                <li>Работы</li>
                <li>Отзывы</li>
                <li>Блог</li>
            </nav>
            <button className='button-contact'>Конаткты</button>
        </header>
    )
}