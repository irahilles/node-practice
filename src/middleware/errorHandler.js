import { HttpError } from 'http-errors';

const errorHandler = (err, req, res, next) => {
  console.error(err);
  console.log(HttpError);
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message || err.name });
  }
  res.status(500).json({ message: 'Something went wrong, please try again' });
};

export default errorHandler;
