<?php

namespace App\Controller;

use App\Entity\Book;
use App\Repository\BookRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\ConstraintViolationListInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/books')]
class BookApiController extends AbstractController
{
    private const FIELDS = [
        'title'           => ['setTitle', 'string'],
        'author'          => ['setAuthor', 'string'],
        'isbn'            => ['setIsbn', 'string'],
        'genre'           => ['setGenre', 'string'],
        'availableCopies' => ['setAvailableCopies', 'integer'],
        'publishedYear'   => ['setPublishedYear', 'integer'],
    ];

    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator,
        private BookRepository $books,
    ) {}

    #[Route('', name: 'api_book_list', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $books = $this->books->findBy([], ['title' => 'ASC']);

        return $this->json(array_map($this->serialize(...), $books));
    }

    #[Route('', name: 'api_book_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = $this->decodeJson($request);
        if (!is_array($data)) {
            return $this->error('Invalid JSON body.', Response::HTTP_BAD_REQUEST);
        }

        $book = new Book();
        $this->applyFields($book, $data);

        return $this->save($book, Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'api_book_show', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function show(?Book $book): JsonResponse
    {
        return $book ? $this->json($this->serialize($book)) : $this->notFound();
    }

    #[Route('/{id}', name: 'api_book_update', methods: ['PUT'], requirements: ['id' => '\d+'])]
    public function update(Request $request, ?Book $book): JsonResponse
    {
        if (!$book) {
            return $this->notFound();
        }

        $data = $this->decodeJson($request);
        if (!is_array($data)) {
            return $this->error('Invalid JSON body.', Response::HTTP_BAD_REQUEST);
        }

        $this->applyFields($book, $data);

        return $this->save($book);
    }

    #[Route('/{id}/available', name: 'api_book_available', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function patchAvailable(Request $request, ?Book $book): JsonResponse
    {
        if (!$book) {
            return $this->notFound();
        }

        $data = $this->decodeJson($request);
        if (!is_array($data) || !array_key_exists('availableCopies', $data)) {
            return $this->error('Missing "availableCopies" field in JSON body.', Response::HTTP_BAD_REQUEST);
        }

        $copies = filter_var($data['availableCopies'], FILTER_VALIDATE_INT);
        if ($copies === false) {
            return $this->error('"availableCopies" must be an integer.', Response::HTTP_BAD_REQUEST);
        }

        $book->setAvailableCopies($copies);

        return $this->save($book);
    }

    #[Route('/{id}', name: 'api_book_delete', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function delete(?Book $book): JsonResponse
    {
        if (!$book) {
            return $this->notFound();
        }

        $this->em->remove($book);
        $this->em->flush();

        return $this->json(null, Response::HTTP_NO_CONTENT);
    }

    private function applyFields(Book $book, array $data): void
    {
        foreach (self::FIELDS as $field => [$setter, $type]) {
            if (array_key_exists($field, $data)) {
                $value = $data[$field];
                settype($value, $type);
                $book->$setter($value);
            }
        }
    }

    private function save(Book $book, int $okStatus = Response::HTTP_OK): JsonResponse
    {
        if ($book->getIsbn()) {
            $existing = $this->books->findOneBy(['isbn' => $book->getIsbn()]);
            if ($existing && $existing->getId() !== $book->getId()) {
                return $this->json(
                    ['errors' => ['isbn: ISBN already exists.']],
                    Response::HTTP_UNPROCESSABLE_ENTITY,
                );
            }
        }

        $errors = $this->validator->validate($book);
        if (count($errors) > 0) {
            return $this->validationErrors($errors);
        }

        if ($book->getId() === null) {
            $this->em->persist($book);
        }
        $this->em->flush();

        return $this->json($this->serialize($book), $okStatus);
    }

    private function decodeJson(Request $request): mixed
    {
        return json_decode($request->getContent(), true);
    }

    private function error(string $message, int $status): JsonResponse
    {
        return $this->json(['error' => $message], $status);
    }

    private function notFound(): JsonResponse
    {
        return $this->error('Book not found.', Response::HTTP_NOT_FOUND);
    }

    private function validationErrors(ConstraintViolationListInterface $errors): JsonResponse
    {
        $messages = [];
        foreach ($errors as $error) {
            $messages[] = $error->getPropertyPath() . ': ' . $error->getMessage();
        }

        return $this->json(['errors' => $messages], Response::HTTP_UNPROCESSABLE_ENTITY);
    }

    private function serialize(Book $book): array
    {
        return [
            'id'              => $book->getId(),
            'title'           => $book->getTitle(),
            'author'          => $book->getAuthor(),
            'isbn'            => $book->getIsbn(),
            'genre'           => $book->getGenre(),
            'availableCopies' => $book->getAvailableCopies(),
            'publishedYear'   => $book->getPublishedYear(),
        ];
    }
}
