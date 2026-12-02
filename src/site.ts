// リポジトリを作ったらここを書き換える
export const REPO = 'OWNER/love-course-tree';
export const BRANCH = 'main';

export const DISCLAIMER =
  'これは京都大学理学部のコースツリーとシラバスを題材にした非公式のパロディです。京都大学および理学部とは一切関係ありません。掲載の科目・教員・内容はすべて架空です。';

export const url = (p: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

export const editUrl = (filePath: string) =>
  `https://github.com/${REPO}/edit/${BRANCH}/${filePath}`;
