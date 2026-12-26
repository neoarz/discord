import image from './nice.png';
export default typeof image === 'string' ? image : image.src;
