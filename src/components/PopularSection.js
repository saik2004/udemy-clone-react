import '../style.css'
import c1 from "../assets/c1.jpg"
import c2 from "../assets/c2.jpg"
import c3 from "../assets/c3.jpg"
import c4 from "../assets/c4.jpg"

function PopularSection(){
    return(
    <div class="popular">
      <h1 class="popular__title">Recomended For You</h1>
      <p class="popular_subtitle">Best Pick For You</p>

      <div class="popular__container">
        <div class="Courses__card">
          <img src={c1} alt="card1" />
          <h3>2023 Sql</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>449 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c2} alt="card2" />
          <h3>2023 Python Data Visualisation Masterclass</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>549 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c3} alt="card3" />
          <h3>2023 Dot Net</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>599 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c4} alt="card4" />
          <h3>2023 Mern Stack</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>756 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c1} alt="card1" />
          <h3>2023 Sql</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>449 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c2} alt="card2" />
          <h3>2023 Python Data Visualisation Masterclass</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>549 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c3} alt="card3" />
          <h3>2023 Dot Net</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>599 <del>1999</del></p>
        </div>

        <div class="Courses__card">
          <img src={c4} alt="card4" />
          <h3>2023 Mern Stack</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>756 <del>1999</del></p>
        </div>
      </div>
    </div>
    )
}

export default PopularSection