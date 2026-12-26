import image from './yay.png';
export default typeof image === 'string' ? image : image.src;
