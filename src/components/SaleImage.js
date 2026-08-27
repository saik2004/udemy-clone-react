import "../style.css"
import Saleimage from "../assets/sale-image.webp"

function SaleImage(){
    return(
    <div class="sale-image">
      <img src={Saleimage} alt="sale-image" />
      <div class="sale-image__offer">
          <h1>Udemy Flash Sale,24 hours to save</h1>
          <p>Get the top course for just 499. just one day to save but life time learn</p>
      </div>
    </div>
    )
}

export default SaleImage