import React from 'react';

interface Iprops {
  className?: string;
}

const BNBIcon = ({ className }: Iprops) => {
  return (
    <svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect y="0.600342" width="20" height="20" fill="url(#pattern0_125_358)" />
      <defs>
        <pattern
          id="pattern0_125_358"
          patternContentUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <use href="#image0_125_358" transform="scale(0.03125)" />
        </pattern>
        <image
          id="image0_125_358"
          width="32"
          height="32"
          preserveAspectRatio="none"
          href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADe0lEQVRYCcVXzU8TQRTvyUQPXvxK1IMHggTsjCgSDxCv4Cd+8M/IwQsa4wmNpgfiyYt3E3SHUgiFEj1wMArYiiYqRuVDndnSXdLuM2+2M27LbjtFIpNsZnfmzfv99r03b97EYoYNnp3eI1i8X1j0qWB0Vljkk2B0XT7++6w/F+9HWUO19cXESPsBwciwsGheMApGj5Qlw7i2PkKEBGSO7hajZIBbhBuBhpDDtZyRm6grAiZ8mCdb9nGLTm8VePM6kubjzfvD0apGuRVv4Rb9uFmJoflDLIG6OCOLItnWWgVX+bk+Ro8IRr9sN7jSxxnNRloCRpr2CkZeK2GT3n3/CPAxkVUy3CKZ0JiwGb2rhEx6NzsEqjkL9xoigVgVti88P3lMMFIwAUYZBKxujZEgBTt54pAmwS36+F/AFRlnbrABS5CEJABvW3dxi/42IeDM31FYsvcKS+AVvlaMOXO3jUhwRn8hdsxOkh4j8LnBCiDPXQZ7shfsdC94zo+KucKbW0YkEDsmGEnUJ9AOJfFOg3gba2BPXdIg9tRlwDHVSnwBBGvX89H6SQIJTEQLUBCpLl9RqhtKIgeeuwb5qSv+2GgHiOQZ+Z6f7gNv4yeURDawprw2IjkhdoxbZCGKAO5xz/kuTS1lUt2Qz1wrg5+C4vIkFFdnQCARRiGfuaHB7fR5udbNPfDlQ0ggdgyDIYyAu5hQFq0kgYrGzkJxJaPni6svNQnUZacvyDVKwM3dDyWB2A0Q6PmrJNkJxbVXSr98F8lOPW9P9lQReKjngj/rE6jlgg/D4DnfZKTLhamugAs6AP+80gXXAy7wrVDXBfWC0B4/57NPdcmdgNGOAScJ4V8r/09f9YOQz2sSOoBD/O9bgkw0sA2z2uSeuwJ2+qI2K25Jz13V87hljbehaSLC5BJsmHwwCWEywqQUbA0lIpmKI3ZCMGDwHdNssHnrSzJGgmOm5wGmf5mK8UAwy4Z+RYQAUc0UvOx//zBCAng0/u/jWFjkoD6OJYmdLEiQAJZJWC5V+73WtyzJskN6N9SSVXOckZnQkgxJYMEoLPJZCW93zy2aiyxKlT+cJG2WJXRk8thaeY6lvvOirUnh1OylJRhJb5cF8JKDl52aoNWTuEfxala+gDbkZ0VcXutGyYDe79UgJt95dvzwjlxOq8mZXM85o0+4Fe9r5Hr+B2BB3gpcUIE0AAAAAElFTkSuQmCC"
        />
      </defs>
    </svg>
  );
};

export default BNBIcon;
