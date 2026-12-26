import image from './happy.png';
export default typeof image === 'string' ? image : image.src;
