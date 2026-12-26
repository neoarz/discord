import image from './100.png';
export default typeof image === 'string' ? image : image.src;
