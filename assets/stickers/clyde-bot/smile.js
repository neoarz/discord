import image from './smile.png';
export default typeof image === 'string' ? image : image.src;
