import type { NextApiRequest, NextApiResponse } from 'next';

type StatusData = {
  builder: string;
  role: string;
  status: string;
};

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<StatusData>
) {
  res.status(200).json({
    builder: 'Faisal Alfarizi',
    role: 'AI-Native Product Builder',
    status: 'open-for-contract-and-freelance',
  });
}
