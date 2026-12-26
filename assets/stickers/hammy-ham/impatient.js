import image from './impatient.png';
export default typeof image === 'string' ? image : image.src;
