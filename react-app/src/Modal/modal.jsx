import './modal.css'

export default function Modal(props) {
let {title, children} = props;


    return (
        <div className="modal__wrapper">
            <div className='modal'>
                <h1 className='modal__header'>{title}</h1>
                <div className="modal__main">
                    {children}
                </div> 
                <button className="modal__close">Х</button>
            </div>

        </div>
        
    )
}