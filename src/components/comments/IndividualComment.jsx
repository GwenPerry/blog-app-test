import React from 'react';
import './commentform.css';

const IndividualComment = ({value}) => {
    console.log({value});
    return (
        <div className="comment">
            <p className="commentN">Name: {value.name}</p>
            <p className="commentC">"{value.body}"</p>
        </div>
    );
}

export default IndividualComment;
