import image from './shrug.png';
export default typeof image === 'string' ? image : image.src;
