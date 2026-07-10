import { prisma } from '@/lib/prisma';
import { validateNotice } from '@/lib/validateNotice';

export default async function handler(req, res) {
  const { id } = req.query;
  const parsedId = parseInt(id, 10);

  if (isNaN(parsedId)) {
    return res.status(400).json({ error: 'Invalid notice ID.' });
  }

  let notice;
  try {
    notice = await prisma.notice.findUnique({
      where: { id: parsedId },
    });
  } catch (error) {
    console.error('Error finding notice:', error);
    return res.status(500).json({ error: 'Database error finding notice.' });
  }

  if (!notice) {
    return res.status(404).json({ error: 'Notice not found.' });
  }

  if (req.method === 'GET') {
    return res.status(200).json(notice);
  } else if (req.method === 'PUT') {
    try {
      const validationError = validateNotice(req.body);
      if (validationError) {
        return res.status(400).json({ error: validationError });
      }

      const { title, body, category, priority, publishDate, imageUrl } = req.body;

      const updatedNotice = await prisma.notice.update({
        where: { id: parsedId },
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: new Date(publishDate),
          imageUrl: imageUrl !== undefined ? imageUrl : notice.imageUrl,
        },
      });

      return res.status(200).json(updatedNotice);
    } catch (error) {
      console.error('Error updating notice:', error);
      return res.status(500).json({ error: 'Failed to update notice.' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await prisma.notice.delete({
        where: { id: parsedId },
      });
      return res.status(200).json({ message: 'Notice deleted successfully.' });
    } catch (error) {
      console.error('Error deleting notice:', error);
      return res.status(500).json({ error: 'Failed to delete notice.' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }
}
