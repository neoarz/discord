import image from './no.png';
export default typeof image === 'string' ? image : image.src;
