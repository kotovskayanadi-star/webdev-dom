import { comments } from './comments.js';

const nameInput = document.querySelector('.add-form-name');
const commentInput = document.querySelector('.add-form-text');
const addButton = document.querySelector('.add-form-button');

export function initCommentHandlers(commentsList, renderComments) {
  const commentCards = commentsList.querySelectorAll('.comment');

  for (const card of commentCards) {
    const index = Number(card.dataset.index);
    const comment = comments[index];
    const likeButton = card.querySelector('.like-button');

    card.addEventListener('click', function () {
      commentInput.value = `> ${comment.name}: ${comment.text}\n`;
    });

    likeButton.addEventListener('click', function (event) {
      event.stopPropagation();

      comment.isLiked = !comment.isLiked;
      comment.likes += comment.isLiked ? 1 : -1;

      renderComments();
    });
  }
}

export function initFormHandlers(renderComments) {
  nameInput.addEventListener('input', function () {
    console.log('Имя изменено');
  });

  commentInput.addEventListener('input', function () {
    console.log('Комментарий изменен');
  });

  addButton.addEventListener('click', function () {
    const name = nameInput.value.trim();
    const comment = commentInput.value.trim();

    if (name === '' || comment === '') {
      alert('Заполните имя и комментарий!');
      return;
    }

    const date = new Date();

    const formattedDate = date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    comments.push({
      name: name,
      date: formattedDate,
      text: comment,
      likes: 0,
      isLiked: false
    });

    renderComments();

    nameInput.value = '';
    commentInput.value = '';
  });
}
