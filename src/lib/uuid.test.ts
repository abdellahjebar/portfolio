import { uuidV5 } from './uuid';

describe('uuidV5', () => {
  it('gives the known result for the DNS namespace and www.example.com', () => {
    expect(uuidV5('www.example.com', '6ba7b810-9dad-11d1-80b4-00c04fd430c8')).toBe(
      '2ed6657d-e927-568b-95e1-2665a8aea6a2',
    );
  });

  it('gives a version 5 UUID, the same for the same name and another for another name', () => {
    const one = uuidV5('article:lorem-one');
    expect(one).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(uuidV5('article:lorem-one')).toBe(one);
    expect(uuidV5('article:lorem-two')).not.toBe(one);
  });
});
