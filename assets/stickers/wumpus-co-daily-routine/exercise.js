import image from './exercise.png';
export default typeof image === 'string' ? image : image.src;
