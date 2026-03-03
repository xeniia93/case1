import './Modal.css';
import close from '../../assets/close.svg';
export function Modal ({handleClick}) {
    return (
        <div className="modal">Образец модельного окна
        <input type="email" name="email" id="email" />
        <input type="text" name="name" id="name" />
        <div onClick={handleClick} className="close-button">
          <img src={close} alt="Close" />
        </div>
        </div>

    )

}