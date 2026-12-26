import image from './popcorn.png';
export default typeof image === 'string' ? image : image.src;
