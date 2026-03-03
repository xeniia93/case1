import './Layout.css';
import efremovaxeniya from '../../assets/efremovaxeniya.png'
export function Layout({ children }) {

    return (
        <main className="layout">
            {children}

            <div className="info"> 
                    <div className="info__text">
                        <h1 >Меня зовут Ефремова Ксения,</h1>
                        <h1>изучаю веб-разработку</h1>
                    </div>
                        <p className='info-p'>Цель - научиться создават красивые веб-сайты, которые удобны для людей.</p>

            </div>
                        

            <img src={efremovaxeniya} alt="Efremova Xeniya" className='myfoto'/>        
        
        </main>
    )
}