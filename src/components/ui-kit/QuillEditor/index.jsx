import React from 'react'
import PropTypes from 'prop-types'
import 'react-quill/dist/quill.snow.css'
import ReactQuill from 'react-quill'

const QuillEditor = ({ value, onChange }) => {
  const handleChange = (content) => {
    onChange(content)
  }

  const customToolbarOptions = {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [
          { color: ['#28A3EB', '#636D82', '#FF0000', '#FFFFFF'] }
        ],
        [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
        ['link', 'image', 'video'],
        ['clean']
      ]
    }
  }

  const editorStyle = {
    height: '200px'
  }

  return (
    <ReactQuill
      value={value}
      onChange={handleChange}
      style={editorStyle}
      modules={customToolbarOptions}
    />
  )
}

QuillEditor.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func
}

export default QuillEditor
