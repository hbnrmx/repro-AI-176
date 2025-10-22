import React, { useRef } from 'react'

export const App: React.FC = () => {

  const scrollToStart = () => { someElementRef?.current.scrollIntoView({ block: 'start' }) }
  const scrollToEnd = () => { someElementRef?.current?.scrollIntoView({ block: 'end' }) }

    const someElementRef = useRef<HTMLDivElement>(null)

  return (
    <div style={{ padding: 16 }}>
      <button onClick={scrollToEnd}>Scroll to End</button>

      <div ref={someElementRef}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat qui non enim iure unde iste nisi ea at? Odio reprehenderit commodi odit distinctio cum esse dicta voluptas obcaecati repudiandae.
      </div>

      <button onClick={scrollToStart}>Scroll to Start</button>
    </div>
  )
}   
