import { useState } from 'react';
import { NoticeEditor } from '../../components/admin/NoticeEditor';
import { blank } from '../../data/mock';
export function CreateNotification() {
  const [initial] = useState(blank);
  return <NoticeEditor initial={initial}/>;
}
