import { Link } from "react-router-dom"
import './first.less'
import Header from '../../../components/Header'
export default function FirstBlock(){
    return(
        <>
            
            <main>
                
                <Header/>
                <div className="container">
                    <article>
                        <p>STRATEGY.HEIGHT.SUCCESS</p>
                        <button><Link to="/contact">Contact Us</Link></button>
                    </article>
                </div>
            </main>
        </>
    )
}