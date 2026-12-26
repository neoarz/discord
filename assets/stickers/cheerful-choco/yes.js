import image from './yes.png';
export default typeof image === 'string' ? image : image.src;
