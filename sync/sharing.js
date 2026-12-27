import {QuarkShareClient} from './vendor/share-api.ts'

const QUARK_LINK = /https:\/\/pan\.quark\.cn\/s\/([a-zA-Z0-9]{4,64})(?![a-zA-Z0-9])/
const PASSCODE = /(?:提取码|访问码|pwd)[:：= ]*([a-zA-Z0-9]{4,8})/
const LIMIT = 4 * 1024 * 1024

export function initSharing(ui, transport, getClient) {
  let detected = '', busy = false
  const escape = ui.esc
  const el = id => document.getElementById(id)
  const button = (id, name) => '<button id="' + id + '" class="btn btn-primary">' + name + '</button>'
  function modal(title, body) {
    ui.modal('<h3 class="modal-title">' + title + '</h3>' + body +
      '<div class="modal-actions"><button class="btn btn-tonal" data-action="close-modal">关闭</button></div>')
  }
  function loading(text) {
    modal('夸克笔记', '<p role="status">' + text + '</p>')
  }

  async function exportLink(cardId) {
    if (busy) return
    const {subject, chapter} = ui.current()
    const cards = cardId ? chapter?.cards.filter(card => card.id === cardId) : chapter?.cards
    if (!cards?.length) return ui.toast('当前没有可分享的笔记')
    const title = cardId ? cards[0].title : chapter.name
    modal('分享笔记', '<p><strong>' + escape(title) + '</strong></p><p>把这份 HTML 上传到夸克并创建分享链接。拥有链接的人可访问。</p>' + button('publishNote','上传并生成链接'))
    el('publishNote').onclick = async () => {
      const api = getClient()
      if (!api) return
      busy = true
      loading('正在上传 HTML…')
      try {
        const html = ui.renderShare(subject,{...chapter, name:title, cards})
        const bytes = new TextEncoder().encode(html)
        if (bytes.length > LIMIT) throw Error('笔记超过 4 MiB，请缩小分享范围')
        const root = await api.ensureFolder('0', 'studynote')
        const folder = await api.ensureFolder(root, 'Shared')
        const filename = title.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,48) || '笔记'
        const item = await api.uploadFile(folder, filename + '-' + crypto.randomUUID().slice(0,8) + '.html', bytes)
        const link = await api.createFileShare(item.fid, filename)
        modal('分享链接已生成', '<p>' + escape(title) + '</p><div class="field"><input readonly value="' + escape(link) +
          '"></div>' + button('sendNote','分享到其他应用') + ' ' + button('copyNote','复制链接'))
        el('sendNote').onclick = () => prompt('share-note-link', link)
        el('copyNote').onclick = () => ui.copy(link)
      } catch (error) {
        modal('分享失败', '<p>' + escape(error.message) + '</p>')
      } finally { busy = false }
    }
  }

  function acceptLink(value = '') {
    if (busy) return ui.toast('夸克操作正在进行')
    const found = QUARK_LINK.exec(value)
    const password = PASSCODE.exec(value)?.[1] || ''
    modal(found ? '检测到夸克笔记链接' : '从夸克链接导入',
      '<div class="field"><label for="noteLink">夸克分享链接</label><input id="noteLink" value="' + escape(found?.[0] || '') +
      '" placeholder="https://pan.quark.cn/s/…"></div><div class="field"><label for="noteCode">提取码（如有）</label><input id="noteCode" value="' + escape(password) +
      '" maxlength="8"></div><p>先查看分享文件，再选择是否转存和导入。</p>' + button('checkShare','查看分享文件'))
    el('checkShare').onclick = async () => {
      const url = el('noteLink').value.trim()
      const id = QUARK_LINK.exec(url)?.[1]
      if (!id || !url.startsWith('https://pan.quark.cn/s/')) return ui.toast('请输入夸克分享链接')
      const code = el('noteCode').value.trim()
      const share = new QuarkShareClient(transport)
      busy = true
      loading('正在查看夸克分享…')
      try {
        const source = await share.openShare(id,code)
        const files = (await share.listDirectory(source,'0')).filter(file => !file.isDirectory && /\.html?$/i.test(file.name) && file.size <= LIMIT)
        if (!files.length) throw Error('分享首页没有可导入的 HTML 文件（每个最多 4 MiB）')
        modal('选择要导入的笔记', '<p>确认后将把所选 HTML 转存到你自己的夸克网盘，再下载预览。</p><div id="shareFiles"></div>')
        for (const file of files) {
          const row = document.createElement('button')
          row.className = 'btn btn-tonal share-file'
          row.textContent = file.name
          row.onclick = () => importFile(source,file)
          el('shareFiles').append(row)
        }
      } catch (error) {
        busy = false
        acceptLink(url + (code ? ' 提取码：'+code : ''))
        ui.toast(error.message)
      } finally { busy = false }
    }
  }

  async function importFile(source,file) {
    if (busy) return
    const api = getClient()
    if (!api) return
    busy = true
    loading('正在转存并下载所选 HTML…')
    try {
      const root = await api.ensureFolder('0','studynote')
      const parent = await api.ensureFolder(root,'Received')
      const target = await api.ensureFolder(parent,source.pwdId+'-'+crypto.randomUUID().slice(0,8))
      const bytes = await api.saveSharedFile(source,file,target)
      const html = new TextDecoder('utf-8',{fatal:true}).decode(bytes)
      if (!/<(?:html|article|body|!doctype)\b/i.test(html)) throw Error('文件没有可识别的 HTML 内容')
      ui.preview(html,file.name,'预览夸克笔记')
      detected = ''
    } catch(error) {
      modal('导入失败', '<p>' + escape(error.message) + '</p>')
    } finally { busy = false }
  }

  window.receiveQuarkLink = (text, method) => {
    detected = text
    if (method === 'share' || !el('modalBackdrop').classList.contains('open')) acceptLink(text)
    else ui.toast('已识别夸克链接，可从设置打开')
  }
  ui.bindSharing({exportLink,acceptLink:()=>acceptLink(detected)})
}



