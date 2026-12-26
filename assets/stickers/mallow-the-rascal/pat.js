import image from './pat.png';
export default typeof image === 'string' ? image : image.src;
