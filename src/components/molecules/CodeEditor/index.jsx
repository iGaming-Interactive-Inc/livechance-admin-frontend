import React, { useEffect, useState } from 'react'
import { highlight, languages } from 'prismjs'
import Editor from 'react-simple-code-editor'
import copy from 'copy-to-clipboard'
import { v4 as uuidv4 } from 'uuid'
import { DialogTitle, IconButton, DialogContent } from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'
import CloseIcon from '@mui/icons-material/Close'
import ImageIcon from '@mui/icons-material/Image'
import CustomDialog from 'components/ui-kit/Dialog/index'
import { setTheme } from './colors'
// import { createGlobalStyle } from 'styled-components'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import { openSuccessToaster } from 'utils/common-services/toaster.services'
import { fetchAllAssets } from 'redux-thunk/thunk/galleryAssets'

// const CreateDynamicStyles = (themeTransitionSpeed, mobileQuery) =>
//   createGlobalStyle`
//     .td {
//         transition: background-color ${themeTransitionSpeed || 0}ms;
//     }
//     .textarea-editor {
//       margin-left: 13px !important;
//     }
//     @media screen and (max-width: ${mobileQuery || 0}px) {
//         .codepen-display {
//             flex-direction: column;
//         }
//         .codepen-editors {
//             width: 100%;
//             margin: 0;
//         }
//         .codepen-textareas {
//             margin-bottom: 10px;
//         }
//         .codepen-results {
//             width: 100%;
//             padding: 10px 10px 6px 10px;
//             box-sizing: border-box;
//         }
//         .codepen-display {
//             height: fit-content !important;
//         }
//         .codepen-iframe-container {
//             height: fit-content;
//             padding: 0;
//         }
//         .codepen-results-title {
//             padding: 10px 0px;
//         }
//     }
// `

function CodeEditor ({
  HTML = '',
  setTemplate,
  dynamicData,
  initial = 'HTML',
  theme,
  resettable,
  height = '80vh',
  themeTransitionSpeed = 150,
  mobileQuery = 800,
  setRequiredKeyData = {},
  setFieldValue,
  details = false
}) {
  // const DynamicStyles = CreateDynamicStyles(themeTransitionSpeed, mobileQuery)

  // determines if the user can reset the editor
  // eslint-disable-next-line no-unneeded-ternary
  const _resettable = resettable !== undefined ? resettable : true
  // save initial state of the editor
  const [_HTML, setHTML] = useState(HTML || '')
  const [_dynamicData, setdynamicData] = useState(dynamicData || '')

  useEffect(() => {
    setTemplate(_HTML)
    setFieldValue && setFieldValue('content', _HTML)
  }, [_HTML])

  useEffect(() => {
    setdynamicData(dynamicData)
  }, [dynamicData])
  // const [_CSS, setCSS] = useState(CSS || '')
  // const [_JS, setJS] = useState(JS || '')

  // if no default language is passed, set html as visible
  const [selected, setSelected] = useState(initial || 'HTML')

  // generate unique id for this iframe
  const iFrameId = uuidv4()
  const [iFrame, setIFrame] = useState(null)
  const [showDialog, setShowDialog] = useState(false)

  const dispatch = useDispatch()
  const allImages = useSelector(state => state.assets.allAssets)

  useEffect(() => {
    dispatch(fetchAllAssets())
  }, [])

  useEffect(() => {
    setTheme(theme)
  }, [theme])

  useEffect(() => {
    setHTML(HTML)
    setTemplate(HTML)
    if (document) {
      const frame = document.getElementById('codepen-iframe-' + iFrameId)
        .contentWindow.document

      setIFrame(frame)
      writeInFrame(frame, _HTML, _dynamicData)
    }
    writeInFrame(iFrame, HTML, dynamicData)
  }, [HTML])

  const resetIFrame = () => {
    const resetButton = document.getElementById('codepen-reset-' + iFrameId)

    resetButton.classList.add('codepen-reset-active')
    setTimeout(() => {
      resetButton.classList.remove('codepen-reset-active')
    }, 400)
    setHTML(HTML || '')
    setdynamicData(dynamicData || '')
    writeInFrame(iFrame, HTML, dynamicData)
    checkForUndefined(iFrame)
  }

  const insertDynamicDataInTemplate = (HTML, dynamicData) => {
    let returnEmail = HTML

    if (dynamicData) {
      try {
        const data = JSON.parse(dynamicData)
        Object.keys(data).forEach((dynamicKey) => {
          const pattern = new RegExp(`<%= *${dynamicKey} *%>`, 'g')
          returnEmail = returnEmail.replaceAll(pattern, data[dynamicKey])
        })
      } catch {
        returnEmail = HTML
      }
    }
    return returnEmail
  }

  const checkForUndefined = () => {
    const frame = document.getElementById('codepen-iframe-' + iFrameId)
      .contentWindow.document

    if (frame.body?.innerHTML?.includes('undefined')) {
      frame.body.innerHTML = ''
    }
  }

  const writeInFrame = async (frame, HTML, dynamicData) => {
    if (frame) {
      frame.open()
      const newHTML = await insertDynamicDataInTemplate(HTML, dynamicData)
      frame.writeln(newHTML)
      frame.close()
    }
  }

  const updateTextArea = (type, val) => {
    let tmpHTML = _HTML
    let tmpDynamacData = _dynamicData

    if (type === 'HTML') {
      setHTML(val)
      tmpHTML = val
    } else if (type === 'dynamicData') {
      setdynamicData(val)
      setRequiredKeyData(JSON.parse(val))
      tmpDynamacData = val
    }
    writeInFrame(iFrame, tmpHTML, tmpDynamacData)
  }

  return (
    <>
      <div className='codepen'>
        {/* <DynamicStyles /> */}
        <div className='codepen-title-flex td'>
          <ImageIcon
            size={23}
            className='codepen-reset'
            onClick={() => setShowDialog(true)}
          />
          {_resettable && (
            <RefreshIcon
              id={'codepen-reset-' + iFrameId}
              title='Reset code'
              onClick={resetIFrame}
              className='codepen-reset'
              size={23}
            />
          )}
        </div>

        <div style={{ height: height || '350px' }} className='codepen-display td'>
          <div className='codepen-editors'>
            <div className='codepen-editor-picker td'>
              <button
                type='button'
                disabled={details}
                className={`td ${selected === 'HTML' ? 'codepen-title-selected ' : ''
                  }`}
                onClick={() => setSelected('HTML')}
              >
                HTML
              </button>
              <button
                className={`td ${selected === 'dynamicData' ? 'codepen-title-selected ' : ''
                  }`}
                type='button'
                disabled={details}
                onClick={() => setSelected('dynamicData')}
              >
                TEST DATA
              </button>
            </div>

            <div
              className={`codepen-editor td ${selected === 'HTML' ? '' : 'codepen-editor-inactive'
                }`}
            >
              {selected === 'HTML' && (
                <Editor
                  disabled={details}
                  className='textarea-editor'
                  value={_HTML}
                  onValueChange={(newVal) => updateTextArea('HTML', newVal)}
                  highlight={(code) => highlight(code, languages.html, 'html')}
                />
              )}
            </div>
            <div
              className={`codepen-editor td ${selected === 'dynamicData' ? '' : 'codepen-editor-inactive'
                }`}
            >
              {selected === 'dynamicData' && (
                <Editor
                  disabled={details}
                  value={_dynamicData}
                  onValueChange={(newVal) =>
                    updateTextArea('dynamicData', newVal)}
                  highlight={(code) => highlight(code, languages.js, 'js')}
                />
              )}
            </div>
            {/* </div> */}
          </div>

          <div className='codepen-results td'>
            <div className='codepen-results-title td'>Results</div>
            <div className='codepen-iframe-container td'>
              <iframe
                disabled={details}
                scrolling='yes'
                title='react-codepen-editor'
                marginWidth='0'
                marginHeight='0'
                className='td'
                id={'codepen-iframe-' + iFrameId}
              />
            </div>
          </div>
        </div>
      </div>
      <CustomDialog
        dialogOpen={showDialog}
        handleDialogClose={() => { setShowDialog(false) }}
        fullWidth
        maxWidth='md'
      >
        <DialogTitle
          id='alert-dialog-title'
          sx={{
            textAlign: 'center',
            fontSize: '30px'
          }}
        >
          Copy image url
          <IconButton
            aria-label='close'
            onClick={() => setShowDialog(false)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500]
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, 200px)',
            justifyContent: 'center',
            columnGap: '10px',
            rowGap: '10px',
            padding: '25px'
          }}
        >
          {allImages && allImages.map(image => (
            <img
              height={100}
              key={image.id}
              src={image.url}
              alt='img'
              style={{ cursor: 'pointer' }}
              onClick={() => {
                copy(image.url)
                openSuccessToaster(dispatch, 'Link copied !!')
              }}
            />
          ))}
        </DialogContent>
      </CustomDialog>
    </>
  )
}

export default CodeEditor
