import { Carousel } from 'react-bootstrap'


export default function Banner() {
  return (
   <div className='banner-full'>
    <Carousel interval={4000} indicators controls fade>
      <Carousel.Item>
        <img 
        className="d-block w-100 banner-img"
        src="https://i.pinimg.com/originals/3f/33/70/3f3370f07800a16092c40e3d7aae1ad3.jpg "
        alt="First slide"
        />
        <Carousel.Caption>
          <h3>Hot Deals</h3>
          <p>Save big on popular gadgets</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 banner-img"
        src="https://avatars.mds.yandex.net/i?id=57dde808641673ea467d175565a358a16d800da9-8191391-images-thumbs&n=13 "
        alt="First slide"
        />
        <Carousel.Caption>
          <h3>Hot Deals</h3>
          <p>Save big on popular gadgets</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 banner-img"
        src="https://i.pinimg.com/736x/b1/c9/0d/b1c90d7ed264b7168dcb6b4eb9cf1742.jpg"
        alt="First slide"
        />
        <Carousel.Caption>
          <h3>Hot Deals</h3>
          <p>Save big on popular gadgets</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 banner-img"
        src="https://avatars.mds.yandex.net/i?id=b187df8e6433aa52192f7ef6795ab44997307f49-8496941-images-thumbs&n=13"
        alt="First slide"
        />
        <Carousel.Caption>
          <h3>Hot Deals</h3>
          <p>Save big on popular gadgets</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
   </div>
  )
}


