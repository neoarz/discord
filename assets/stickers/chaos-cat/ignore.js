import image from './ignore.png';
export default typeof image === 'string' ? image : image.src;
