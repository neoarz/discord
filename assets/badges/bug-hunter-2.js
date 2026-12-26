import image from './bug-hunter-2.png';
export default typeof image === 'string' ? image : image.src;
