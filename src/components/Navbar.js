
import "../style.css"

function Navbar(){
    return(
        <div class="navbar">
      <div class="navbar__section1">
        <h1 class="navbar__section1-title">Udemy</h1>
      </div>

      <div class="navbar__section2">
        <i class="bi bi-search"></i>

        <input
          type="text"
          placeholder="Search for anything here. Tech, Buisness, Art..."
        />
      </div>

      <div class="navbar__section3">
        <p>Courses</p>
        <div class="mylearning">
          <p>My Learning</p>
           <div class="mylearning__popup">
                <p>you not purchased course yet</p>
           </div>
        </div>
        <i class="bi bi-cart-check-fill"></i>
        <i class="bi bi-bell-fill"></i>
        <i class="bi bi-person-fill"></i>
      </div>

      <div class="navbar__section__4">
       <i class="bi bi-list"></i>
      </div>
    </div>
    )
}

export default Navbar