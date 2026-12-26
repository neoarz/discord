import image from './cat-ears.png';
export default typeof image === 'string' ? image : image.src;
