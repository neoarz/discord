import image from './sick.png';
export default typeof image === 'string' ? image : image.src;
