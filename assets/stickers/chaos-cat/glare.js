import image from './glare.png';
export default typeof image === 'string' ? image : image.src;
