import image from './cursed.png';
export default typeof image === 'string' ? image : image.src;
