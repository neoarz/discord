import image from './smirk.png';
export default typeof image === 'string' ? image : image.src;
