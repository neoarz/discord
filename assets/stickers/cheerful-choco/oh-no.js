import image from './oh-no.png';
export default typeof image === 'string' ? image : image.src;
