import image from './heck.png';
export default typeof image === 'string' ? image : image.src;
