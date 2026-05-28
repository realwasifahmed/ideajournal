TipTap Editor Configuration

    COMPONENT TipTapEditor:
        PROPS:
            content: Object (initial JSON)
            onChange: Function (returns JSON)
            placeholder: String
        
        CONFIGURATION:
            editor = useEditor({
                extensions: [
                    StarterKit,
                    Image.configure({
                        inline: true,
                        allowBase64: false
                    }),
                    Link.configure({
                        openOnClick: false,
                        autolink: true,
                        linkOnPaste: true
                    }),
                    Placeholder.configure({ placeholder: props.placeholder }),
                    CustomEmbed  // custom node for link preview cards
                ],
                content: props.content,
                onUpdate: ({ editor }) => {
                    json = editor.getJSON()
                    props.onChange(json)
                    
                    // AUTO-DETECT URLS
                    urls = extractUrlsFromJson(json)
                    IF urls.length > 0:
                        fetchPreviews(urls)
                }
            })
        
        RENDER:
            <div className="editor-wrapper">
                <MenuBar editor={editor} />
                <EditorContent editor={editor} />
            </div>

        FUNCTION fetchPreviews(urls):
            FOR EACH url in urls:
                IF NOT already has embed for this url in editor:
                    response = POST /api/preview { url }
                    IF response.preview:
                        INSERT embed node into editor at cursor position

Timeline Component

    COMPONENT Timeline:
    PROPS:
        updates: Array
        onEdit: Function
        onDelete: Function
    
    RENDER:
        <div className="timeline-container">
            <div className="timeline-line" />  // vertical line
            
            FOR EACH update IN updates (sorted by createdAt DESC):
                <TimelineCard
                    key={update._id}
                    update={update}
                    position={index % 2 === 0 ? 'left' : 'right'}  // alternating
                    onEdit={() => onEdit(update)}
                    onDelete={() => onDelete(update._id)}
                />
            
            <div className="timeline-start">
                "Idea created on {formatDate(ideaCreatedAt)}"
            </div>
        </div>

    COMPONENT TimelineCard:
        RENDER:
            <div className={`timeline-card ${position}`}>
                <h4>{update.title}</h4>
                <span className="date">{formatDate(update.createdAt)}</span>
                
                <div className="content">
                    {renderTipTapJson(update.content)}
                </div>
                
                IF update.embeds.length > 0:
                    <div className="embeds">
                        FOR EACH embed IN update.embeds:
                            <EmbedCard data={embed} />
                    </div>
                
                IF update.images.length > 0:
                    <div className="image-gallery">
                        FOR EACH image IN update.images:
                            <img src={image} alt="Update image" />
                    </div>
                
                <div className="actions">
                    <button onClick={onEdit}>Edit</button>
                    <button onClick={onDelete}>Delete</button>
                </div>
            </div>

Metadata Editor (Extensible Fields)

    COMPONENT MetadataEditor:
    PROPS:
        metadata: Object
        onChange: Function
    
    STATE:
        fields: Array of { key, value } from Object.entries(metadata)
    
    RENDER:
        <div className="metadata-editor">
            <h4>Custom Fields</h4>
            
            FOR EACH field IN fields:
                <div className="field-row">
                    <input
                        value={field.key}
                        onChange={(e) => updateKey(index, e.target.value)}
                        placeholder="Field name"
                    />
                    <input
                        value={field.value}
                        onChange={(e) => updateValue(index, e.target.value)}
                        placeholder="Value"
                    />
                    <button onClick={() => removeField(index)}>Remove</button>
                </div>
            
            <button onClick={addField}>+ Add Field</button>
        </div>
    
    FUNCTION addField():
        PUSH { key: '', value: '' } TO fields
    
    FUNCTION removeField(index):
        REMOVE fields[index]
        emitChange()
    
    FUNCTION updateKey(index, newKey):
        SET fields[index].key = newKey
        emitChange()
    
    FUNCTION updateValue(index, newValue):
        SET fields[index].value = newValue
        emitChange()
    
    FUNCTION emitChange():
        result = {}
        FOR EACH field IN fields:
            IF field.key.trim() !== '':
                result[field.key] = field.value
        onChange(result)

